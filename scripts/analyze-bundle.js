#!/usr/bin/env node

/**
 * Bundle Analysis Script
 * Analyzes webpack/vite bundle for optimization opportunities
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class BundleAnalyzer {
    constructor() {
        this.results = {
            totalSize: 0,
            chunks: [],
            largeModules: [],
            duplicates: [],
            optimizations: []
        };
    }

    async analyze() {
        console.log('🔍 Starting Bundle Analysis...\n');

        try {
            // Run vite build with bundle analysis
            console.log('📦 Building bundle with analysis...');
            const buildOutput = execSync('npm run build', {
                encoding: 'utf8',
                stdio: 'pipe'
            });

            // Parse manifest file
            await this.parseManifest();

            // Analyze bundle size
            await this.analyzeBundleSize();

            // Find large modules
            await this.findLargeModules();

            // Check for duplicates
            await this.findDuplicates();

            // Generate recommendations
            await this.generateRecommendations();

            // Save report
            await this.saveReport();

            console.log('✅ Bundle analysis complete!');
            console.log('📄 Report saved to: bundle-analysis-report.json');

        } catch (error) {
            console.error('❌ Error during analysis:', error.message);
            process.exit(1);
        }
    }

    async parseManifest() {
        const manifestPath = path.join(process.cwd(), 'public/build/manifest.json');

        if (!fs.existsSync(manifestPath)) {
            throw new Error('Manifest file not found. Run `npm run build` first.');
        }

        const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

        for (const [key, asset] of Object.entries(manifest)) {
            const assetPath = path.join(process.cwd(), 'public', asset.file);
            const stats = fs.statSync(assetPath);

            this.results.chunks.push({
                name: key,
                file: asset.file,
                size: stats.size,
                sizeKB: (stats.size / 1024).toFixed(2),
                isEntry: key.endsWith('.js') && !key.includes('chunk')
            });

            this.results.totalSize += stats.size;
        }
    }

    async analyzeBundleSize() {
        console.log(`📊 Total Bundle Size: ${(this.results.totalSize / 1024 / 1024).toFixed(2)} MB`);

        const largeChunks = this.results.chunks
            .filter(chunk => chunk.size > 500 * 1024) // > 500KB
            .sort((a, b) => b.size - a.size);

        if (largeChunks.length > 0) {
            console.log('\n🚨 Large chunks detected:');
            largeChunks.forEach(chunk => {
                console.log(`  - ${chunk.name}: ${chunk.sizeKB} KB`);
            });
        }
    }

    async findLargeModules() {
        // This would require additional tools like webpack-bundle-analyzer
        // For now, we'll check individual files in build directory
        const buildDir = path.join(process.cwd(), 'public/build/assets');

        if (!fs.existsSync(buildDir)) return;

        const files = fs.readdirSync(buildDir);

        for (const file of files) {
            if (file.endsWith('.js')) {
                const filePath = path.join(buildDir, file);
                const stats = fs.statSync(filePath);

                if (stats.size > 200 * 1024) { // > 200KB
                    this.results.largeModules.push({
                        file,
                        size: stats.size,
                        sizeKB: (stats.size / 1024).toFixed(2)
                    });
                }
            }
        }
    }

    async findDuplicates() {
        // Simple duplicate detection based on file names
        const fileNames = this.results.chunks.map(chunk => chunk.file);
        const duplicates = fileNames.filter((file, index) => fileNames.indexOf(file) !== index);

        if (duplicates.length > 0) {
            this.results.duplicates = [...new Set(duplicates)];
        }
    }

    async generateRecommendations() {
        const recommendations = [];

        // Check total size
        if (this.results.totalSize > 5 * 1024 * 1024) { // > 5MB
            recommendations.push({
                type: 'size',
                priority: 'high',
                message: 'Bundle size is large (>5MB). Consider code splitting.',
                action: 'Implement dynamic imports for large components'
            });
        }

        // Check large chunks
        const largeChunks = this.results.chunks.filter(chunk => chunk.size > 500 * 1024);
        if (largeChunks.length > 0) {
            recommendations.push({
                type: 'chunks',
                priority: 'medium',
                message: `${largeChunks.length} chunks are larger than 500KB`,
                action: 'Split large chunks into smaller, focused chunks'
            });
        }

        // Check vendor chunks
        const vendorChunks = this.results.chunks.filter(chunk =>
            chunk.name.includes('vendor') && chunk.size > 300 * 1024
        );
        if (vendorChunks.length > 0) {
            recommendations.push({
                type: 'vendor',
                priority: 'medium',
                message: 'Vendor chunks are large',
                action: 'Review and optimize vendor dependencies'
            });
        }

        // Check for optimization opportunities
        if (this.results.chunks.length < 5) {
            recommendations.push({
                type: 'splitting',
                priority: 'low',
                message: 'Limited code splitting detected',
                action: 'Implement more granular code splitting'
            });
        }

        this.results.optimizations = recommendations;
    }

    async saveReport() {
        const reportPath = path.join(process.cwd(), 'bundle-analysis-report.json');

        const report = {
            timestamp: new Date().toISOString(),
            summary: {
                totalSize: this.results.totalSize,
                totalSizeMB: (this.results.totalSize / 1024 / 1024).toFixed(2),
                chunkCount: this.results.chunks.length,
                largeModulesCount: this.results.largeModules.length,
                duplicateCount: this.results.duplicates.length,
                optimizationCount: this.results.optimizations.length
            },
            details: this.results,
            recommendations: this.results.optimizations
        };

        fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));

        // Also create a readable summary
        await this.createSummaryReport(report);
    }

    async createSummaryReport(report) {
        const summaryPath = path.join(process.cwd(), 'bundle-analysis-summary.md');

        let content = `# Bundle Analysis Report\n\n`;
        content += `**Generated:** ${report.timestamp}\n\n`;

        content += `## 📊 Summary\n\n`;
        content += `- **Total Size:** ${report.summary.totalSizeMB} MB\n`;
        content += `- **Chunks:** ${report.summary.chunkCount}\n`;
        content += `- **Large Modules:** ${report.summary.largeModulesCount}\n`;
        content += `- **Optimizations:** ${report.summary.optimizationCount}\n\n`;

        if (report.recommendations.length > 0) {
            content += `## 🎯 Recommendations\n\n`;

            const highPriority = report.recommendations.filter(r => r.priority === 'high');
            const mediumPriority = report.recommendations.filter(r => r.priority === 'medium');
            const lowPriority = report.recommendations.filter(r => r.priority === 'low');

            if (highPriority.length > 0) {
                content += `### 🔴 High Priority\n\n`;
                highPriority.forEach(rec => {
                    content += `- **${rec.message}**\n`;
                    content += `  - Action: ${rec.action}\n\n`;
                });
            }

            if (mediumPriority.length > 0) {
                content += `### 🟠 Medium Priority\n\n`;
                mediumPriority.forEach(rec => {
                    content += `- **${rec.message}**\n`;
                    content += `  - Action: ${rec.action}\n\n`;
                });
            }

            if (lowPriority.length > 0) {
                content += `### 🟡 Low Priority\n\n`;
                lowPriority.forEach(rec => {
                    content += `- **${rec.message}**\n`;
                    content += `  - Action: ${rec.action}\n\n`;
                });
            }
        }

        content += `## 📈 Top 10 Largest Chunks\n\n`;
        const largestChunks = report.details.chunks
            .sort((a, b) => b.size - a.size)
            .slice(0, 10);

        largestChunks.forEach((chunk, index) => {
            content += `${index + 1}. **${chunk.name}** - ${chunk.sizeKB} KB\n`;
        });

        fs.writeFileSync(summaryPath, content);
        console.log('📄 Summary report saved to: bundle-analysis-summary.md');
    }
}

// Run analysis
if (require.main === module) {
    const analyzer = new BundleAnalyzer();
    analyzer.analyze().catch(console.error);
}

module.exports = BundleAnalyzer;
