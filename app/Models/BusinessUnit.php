<?php

namespace App\Models;

use App\Models\Concerns\SyncScopes;
use App\Models\Traits\TenantOwned;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class BusinessUnit extends Model
{
    use HasFactory;
    use SoftDeletes;
    use TenantOwned;
    use SyncScopes;

    protected $table = 'business_units';

    protected $primaryKey = 'business_unit_id';

    public $incrementing = true;

    protected $keyType = 'int';

    public function getRouteKeyName(): string
    {
        return 'business_unit_id';
    }

    public $timestamps = true;

    protected $fillable = ['business_id', 'name', 'email', 'phone', 'address', 'timezone', 'opening_time', 'closing_time', 'currency', 'tax_rate', 'created_by', 'updated_by', 'deleted_by'];

    protected $casts = ['tax_rate' => 'decimal:2', 'created_at' => 'datetime', 'updated_at' => 'datetime', 'deleted_at' => 'datetime'];

    public function business()
    {
        return $this->belongsTo(\App\Models\Business::class, 'business_id', 'business_id');
    }

    public function businessUnitHours()
    {
        return $this->hasMany(\App\Models\BusinessUnitHour::class, 'business_unit_id', 'business_unit_id');
    }

    public function memberships()
    {
        return $this->hasMany(\App\Models\Membership::class, 'business_unit_id', 'business_unit_id');
    }

    public function notificationSettings()
    {
        return $this->hasMany(\App\Models\NotificationSetting::class, 'business_unit_id', 'business_unit_id');
    }

    public function systemNotifications()
    {
        return $this->hasMany(\App\Models\SystemNotification::class, 'business_unit_id', 'business_unit_id');
    }

    public function serviceCategories()
    {
        return $this->hasMany(\App\Models\ServiceCategory::class, 'business_unit_id', 'business_unit_id');
    }

    public function services()
    {
        return $this->hasMany(\App\Models\Service::class, 'business_unit_id', 'business_unit_id');
    }

    public function servicePackages()
    {
        return $this->hasMany(\App\Models\ServicePackage::class, 'business_unit_id', 'business_unit_id');
    }

    public function businesses()
    {
        return $this->belongsToMany(\App\Models\Business::class, 'service_packages', 'business_unit_id', 'business_id');
    }

    public function sales()
    {
        return $this->hasMany(\App\Models\Sale::class, 'business_unit_id', 'business_unit_id');
    }

    public function saleItems()
    {
        return $this->hasMany(\App\Models\SaleItem::class, 'business_unit_id', 'business_unit_id');
    }

    public function transactions()
    {
        return $this->hasMany(\App\Models\Transaction::class, 'business_unit_id', 'business_unit_id');
    }

    public function userWorkSchedules()
    {
        return $this->hasMany(\App\Models\UserWorkSchedule::class, 'business_unit_id', 'business_unit_id');
    }

    public function scheduleOverrides()
    {
        return $this->hasMany(\App\Models\ScheduleOverride::class, 'business_unit_id', 'business_unit_id');
    }

    public function appointments()
    {
        return $this->hasMany(\App\Models\Appointment::class, 'business_unit_id', 'business_unit_id');
    }

    public function anamnesisQuestions()
    {
        return $this->hasMany(\App\Models\AnamnesisQuestion::class, 'created_by_business_unit_id', 'business_unit_id');
    }

    public function anamnesisQuestionScopes()
    {
        return $this->hasMany(\App\Models\AnamnesisQuestionScope::class, 'business_unit_id', 'business_unit_id');
    }

    public function patientFeedbacks()
    {
        return $this->hasMany(\App\Models\PatientFeedback::class, 'business_unit_id', 'business_unit_id');
    }

    public function calendarIntegrations()
    {
        return $this->hasMany(\App\Models\CalendarIntegration::class, 'business_unit_id', 'business_unit_id');
    }

    public function appointmentIntegrations()
    {
        return $this->hasMany(\App\Models\AppointmentIntegration::class, 'business_unit_id', 'business_unit_id');
    }
}
