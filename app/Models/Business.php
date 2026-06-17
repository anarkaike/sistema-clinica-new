<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Business extends Model
{
    use HasFactory;
    use SoftDeletes;

    protected $table = 'businesses';

    protected $primaryKey = 'business_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public $timestamps = true;

    protected $fillable = ['market_vertical_id', 'name', 'plan_id', 'domain', 'slug', 'colors', 'images', 'blocked_at', 'blocked_reason', 'created_by', 'updated_by', 'deleted_by'];

    protected $casts = ['colors' => 'array', 'images' => 'array', 'blocked_at' => 'datetime', 'created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    public function isBlocked(): bool
    {
        return $this->blocked_at !== null;
    }

    /**
     * Define a chave de rota para o Orion resolver corretamente o ID
     */
    public function getRouteKeyName(): string
    {
        return 'business_id';
    }

    public function marketVertical()
    {
        return $this->belongsTo(\App\Models\MarketVertical::class, 'market_vertical_id', 'market_vertical_id');
    }

    public function plan()
    {
        return $this->belongsTo(\App\Models\Plan::class, 'plan_id', 'plan_id');
    }

    public function apiKeys()
    {
        return $this->hasMany(\App\Models\ApiKey::class, 'business_id', 'business_id');
    }

    public function businessUnits()
    {
        return $this->hasMany(\App\Models\BusinessUnit::class, 'business_id', 'business_id');
    }

    public function memberships()
    {
        return $this->hasMany(\App\Models\Membership::class, 'business_id', 'business_id');
    }

    public function notificationSettings()
    {
        return $this->hasMany(\App\Models\NotificationSetting::class, 'business_id', 'business_id');
    }

    public function systemNotifications()
    {
        return $this->hasMany(\App\Models\SystemNotification::class, 'business_id', 'business_id');
    }

    public function serviceCategories()
    {
        return $this->hasMany(\App\Models\ServiceCategory::class, 'business_id', 'business_id');
    }

    public function services()
    {
        return $this->hasMany(\App\Models\Service::class, 'business_id', 'business_id');
    }

    public function servicePackages()
    {
        return $this->hasMany(\App\Models\ServicePackage::class, 'business_id', 'business_id');
    }

    public function businessUnitsPivot()
    {
        return $this->belongsToMany(\App\Models\BusinessUnit::class, 'service_packages', 'business_id', 'business_unit_id');
    }

    public function sales()
    {
        return $this->hasMany(\App\Models\Sale::class, 'business_id', 'business_id');
    }

    public function saleItems()
    {
        return $this->hasMany(\App\Models\SaleItem::class, 'business_id', 'business_id');
    }

    public function transactions()
    {
        return $this->hasMany(\App\Models\Transaction::class, 'business_id', 'business_id');
    }

    public function userWorkSchedules()
    {
        return $this->hasMany(\App\Models\UserWorkSchedule::class, 'business_id', 'business_id');
    }

    public function scheduleOverrides()
    {
        return $this->hasMany(\App\Models\ScheduleOverride::class, 'business_id', 'business_id');
    }

    public function appointments()
    {
        return $this->hasMany(\App\Models\Appointment::class, 'business_id', 'business_id');
    }

    public function anamnesisQuestions()
    {
        return $this->hasMany(\App\Models\AnamnesisQuestion::class, 'created_by_business_id', 'business_id');
    }

    public function anamnesisQuestionScopes()
    {
        return $this->hasMany(\App\Models\AnamnesisQuestionScope::class, 'business_id', 'business_id');
    }

    public function anamnesisAnswers()
    {
        return $this->hasMany(\App\Models\AnamnesisAnswer::class, 'business_id', 'business_id');
    }

    public function patientFeedbacks()
    {
        return $this->hasMany(\App\Models\PatientFeedback::class, 'business_id', 'business_id');
    }

    public function calendarIntegrations()
    {
        return $this->hasMany(\App\Models\CalendarIntegration::class, 'business_id', 'business_id');
    }

    public function appointmentIntegrations()
    {
        return $this->hasMany(\App\Models\AppointmentIntegration::class, 'business_id', 'business_id');
    }
}
