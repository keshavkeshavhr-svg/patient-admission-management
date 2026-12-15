from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator, RegexValidator
from django.utils import timezone

class Patient(models.Model):
    """
    Patient model representing admitted patients in the hospital
    """

    # Gender choices
    GENDER_CHOICES = [
        ('Male', 'Male'),
        ('Female', 'Female'),
        ('Other', 'Other'),
    ]

    # Status choices
    STATUS_CHOICES = [
        ('Admitted', 'Admitted'),
        ('Discharged', 'Discharged'),
    ]

    # Ward choices
    WARD_CHOICES = [
        ('General Ward', 'General Ward'),
        ('ICU', 'ICU'),
        ('Private Ward', 'Private Ward'),
        ('Emergency Ward', 'Emergency Ward'),
        ('Pediatric Ward', 'Pediatric Ward'),
    ]

    # Department choices
    DEPARTMENT_CHOICES = [
        ('Cardiology', 'Cardiology'),
        ('Neurology', 'Neurology'),
        ('Orthopedics', 'Orthopedics'),
        ('Pediatrics', 'Pediatrics'),
        ('General Medicine', 'General Medicine'),
        ('Surgery', 'Surgery'),
        ('Emergency', 'Emergency'),
    ]

    # Doctor choices
    DOCTOR_CHOICES = [
        ('Dr. Sharma', 'Dr. Sharma'),
        ('Dr. Patel', 'Dr. Patel'),
        ('Dr. Kumar', 'Dr. Kumar'),
        ('Dr. Singh', 'Dr. Singh'),
        ('Dr. Reddy', 'Dr. Reddy'),
        ('Dr. Gupta', 'Dr. Gupta'),
        ('Dr. Mehta', 'Dr. Mehta'),
    ]

    # Name validator - letters, spaces, and common name characters only
    name_validator = RegexValidator(
        regex=r'^[a-zA-Z\s.]+$',
        message='Name must contain only letters, spaces, and periods.'
    )

    # Patient fields
    name = models.CharField(
        max_length=100,
        validators=[name_validator],
        help_text='Patient full name (letters only)'
    )

    age = models.IntegerField(
        validators=[
            MinValueValidator(0, message='Age cannot be negative.'),
            MaxValueValidator(120, message='Age cannot exceed 120.')
        ],
        help_text='Patient age (0-120)'
    )

    gender = models.CharField(
        max_length=10,
        choices=GENDER_CHOICES,
        help_text='Patient gender'
    )

    ward = models.CharField(
        max_length=50,
        choices=WARD_CHOICES,
        help_text='Assigned ward'
    )

    department = models.CharField(
        max_length=50,
        choices=DEPARTMENT_CHOICES,
        help_text='Medical department'
    )

    doctor = models.CharField(
        max_length=50,
        choices=DOCTOR_CHOICES,
        help_text='Assigned doctor'
    )

    admission_date = models.DateField(
        help_text='Date of admission (cannot be future date)'
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='Admitted',
        help_text='Current patient status'
    )

    # Metadata
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-admission_date', '-created_at']
        verbose_name = 'Patient'
        verbose_name_plural = 'Patients'

    def __str__(self):
        return f"{self.name} - {self.status}"

    def clean(self):
        """
        Custom validation method
        """
        from django.core.exceptions import ValidationError

        # Validate admission date is not in the future
        if self.admission_date and self.admission_date > timezone.now().date():
            raise ValidationError({
                'admission_date': 'Admission date cannot be in the future.'
            })

    def save(self, *args, **kwargs):
        """
        Override save method to call clean() for validation
        """
        self.full_clean()
        super().save(*args, **kwargs)
