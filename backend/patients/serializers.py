from rest_framework import serializers
from .models import Patient
from django.utils import timezone

class PatientSerializer(serializers.ModelSerializer):
    """
    Serializer for Patient model with validation
    """

    class Meta:
        model = Patient
        fields = [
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
            'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def validate_name(self, value):
        """
        Validate that name contains only letters, spaces, and periods
        """
        import re
        if not re.match(r'^[a-zA-Z\s.]+$', value):
            raise serializers.ValidationError(
                "Name must contain only letters, spaces, and periods."
            )
        return value

    def validate_age(self, value):
        """
        Validate age is between 0 and 120
        """
        if value < 0:
            raise serializers.ValidationError("Age cannot be negative.")
        if value > 120:
            raise serializers.ValidationError("Age cannot exceed 120.")
        return value

    def validate_admission_date(self, value):
        """
        Validate admission date is not in the future
        """
        if value > timezone.now().date():
            raise serializers.ValidationError(
                "Admission date cannot be in the future."
            )
        return value

    def validate(self, data):
        """
        Object-level validation
        """
        # Ensure all required fields are present
        required_fields = ['name', 'age', 'gender', 'ward', 'department', 'doctor', 'admission_date']

        for field in required_fields:
            if field not in data or not data[field]:
                raise serializers.ValidationError({
                    field: f"{field.replace('_', ' ').title()} is required."
                })

        return data
