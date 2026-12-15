from django.contrib import admin
from .models import Patient

@admin.register(Patient)
class PatientAdmin(admin.ModelAdmin):
    """
    Admin interface for Patient model
    """

    # Fields to display in the list view
    list_display = [
        'id',
        'name',
        'age',
        'gender',
        'ward',
        'department',
        'doctor',
        'admission_date',
        'status',
        'created_at',
    ]

    # Fields that can be used for filtering
    list_filter = [
        'status',
        'ward',
        'department',
        'doctor',
        'gender',
        'admission_date',
    ]

    # Fields that can be searched
    search_fields = [
        'name',
        'doctor',
    ]

    # Fields that are read-only
    readonly_fields = [
        'created_at',
        'updated_at',
    ]

    # Default ordering
    ordering = ['-admission_date', '-created_at']

    # Number of items per page
    list_per_page = 20

    # Fields to display in the detail view
    fieldsets = (
        ('Patient Information', {
            'fields': ('name', 'age', 'gender')
        }),
        ('Hospital Details', {
            'fields': ('ward', 'department', 'doctor', 'admission_date', 'status')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
