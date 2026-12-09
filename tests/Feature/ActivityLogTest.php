<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use PHPUnit\Framework\Attributes\Test;
use Spatie\Activitylog\Models\Activity;
use Tests\TestCase;

/**
 * Testes de Activity Log
 *
 * Testa a funcionalidade de log de atividades usando spatie/laravel-activitylog
 */
class ActivityLogTest extends TestCase
{
    use RefreshDatabase;

    protected User $user;

    protected function setUp(): void
    {
        parent::setUp();

        $this->user = User::factory()->create();
    }

    #[Test]
    public function it_can_log_activity_manually()
    {
        activity()
            ->causedBy($this->user)
            ->log('Test activity');

        $this->assertDatabaseHas('activity_log', [
            'causer_id' => $this->user->id,
            'causer_type' => User::class,
            'description' => 'Test activity',
        ]);
    }

    #[Test]
    public function it_can_log_activity_with_subject()
    {
        $subject = User::factory()->create();

        activity()
            ->performedOn($subject)
            ->causedBy($this->user)
            ->log('Viewed user profile');

        $this->assertDatabaseHas('activity_log', [
            'subject_id' => $subject->id,
            'subject_type' => User::class,
            'causer_id' => $this->user->id,
            'description' => 'Viewed user profile',
        ]);
    }

    #[Test]
    public function it_can_log_activity_with_properties()
    {
        activity()
            ->causedBy($this->user)
            ->withProperties([
                'ip' => '192.168.1.1',
                'action' => 'export',
            ])
            ->log('Exported report');

        $activity = Activity::where('causer_id', $this->user->id)->first();

        $this->assertNotNull($activity);
        $this->assertEquals('192.168.1.1', $activity->properties['ip']);
        $this->assertEquals('export', $activity->properties['action']);
    }

    #[Test]
    public function it_can_retrieve_activities_for_causer()
    {
        activity()->causedBy($this->user)->log('Activity 1');
        activity()->causedBy($this->user)->log('Activity 2');
        activity()->causedBy($this->user)->log('Activity 3');

        $activities = Activity::causedBy($this->user)->get();

        $this->assertEquals(3, $activities->count());
    }

    #[Test]
    public function it_can_retrieve_activities_for_subject()
    {
        $subject = User::factory()->create();

        activity()->performedOn($subject)->log('Action 1');
        activity()->performedOn($subject)->log('Action 2');

        $activities = Activity::forSubject($subject)->get();

        $this->assertEquals(2, $activities->count());
    }

    #[Test]
    public function it_can_filter_activities_by_description()
    {
        activity()->causedBy($this->user)->log('Viewed profile');
        activity()->causedBy($this->user)->log('Exported report');
        activity()->causedBy($this->user)->log('Viewed dashboard');

        $activities = Activity::where('description', 'LIKE', '%Viewed%')->get();

        $this->assertEquals(2, $activities->count());
    }
}
