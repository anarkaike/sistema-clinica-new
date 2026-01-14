<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BusinessUnitHour extends Model
{
    use HasFactory;
    use SyncScopes;

    protected $table = 'business_unit_hours';

    protected $primaryKey = 'business_unit_hour_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'business_unit_hour_id';
    }

    public $timestamps = true;

    protected $fillable = ['business_unit_id', 'day_of_week', 'opening_time', 'closing_time', 'is_closed'];

    protected $casts = ['is_closed' => 'boolean', 'created_at' => 'datetime', 'updated_at' => 'datetime'];

    public function businessUnit()
    {
        return $this->belongsTo(\App\Models\BusinessUnit::class, 'business_unit_id', 'business_unit_id');
    }

    protected function openingTime(): Attribute
    {
        return Attribute::make(
            get: fn ($value) => $this->formatTime($value),
        );
    }

    protected function closingTime(): Attribute
    {
        return Attribute::make(
            get: fn ($value) => $this->formatTime($value),
        );
    }

    private function formatTime(?string $value): ?string
    {
        if ($value === null) {
            return null;
        }

        return substr($value, 0, 5);
    }
}
