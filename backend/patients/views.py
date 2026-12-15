from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from .models import Patient
from .serializers import PatientSerializer

class PatientViewSet(viewsets.ModelViewSet):
    """
    API ViewSet for Patient CRUD operations

    Provides:
    - list: GET /api/patients/ - Get all patients
    - create: POST /api/patients/ - Add new patient
    - retrieve: GET /api/patients/{id}/ - Get single patient
    - update: PUT /api/patients/{id}/ - Update patient (full)
    - partial_update: PATCH /api/patients/{id}/ - Update patient (partial)
    - destroy: DELETE /api/patients/{id}/ - Delete patient
    - discharge: POST /api/patients/{id}/discharge/ - Mark as discharged
    """

    queryset = Patient.objects.all()
    serializer_class = PatientSerializer

    # Enable filtering, searching, and ordering
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]

    # Fields that can be filtered
    filterset_fields = ['ward', 'department', 'doctor', 'status', 'gender']

    # Fields that can be searched
    search_fields = ['name', 'doctor']

    # Fields that can be used for ordering
    ordering_fields = ['admission_date', 'created_at', 'name', 'age']
    ordering = ['-admission_date']  # Default ordering

    def create(self, request, *args, **kwargs):
        """
        Create a new patient with validation
        """
        serializer = self.get_serializer(data=request.data)

        if serializer.is_valid():
            self.perform_create(serializer)
            return Response(
                {
                    'message': 'Patient added successfully',
                    'data': serializer.data
                },
                status=status.HTTP_201_CREATED
            )

        return Response(
            {
                'message': 'Failed to add patient',
                'errors': serializer.errors
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    def update(self, request, *args, **kwargs):
        """
        Update patient with validation
        """
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)

        if serializer.is_valid():
            self.perform_update(serializer)
            return Response(
                {
                    'message': 'Patient updated successfully',
                    'data': serializer.data
                },
                status=status.HTTP_200_OK
            )

        return Response(
            {
                'message': 'Failed to update patient',
                'errors': serializer.errors
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    def destroy(self, request, *args, **kwargs):
        """
        Delete patient
        """
        instance = self.get_object()
        patient_name = instance.name
        self.perform_destroy(instance)

        return Response(
            {
                'message': f'Patient "{patient_name}" deleted successfully'
            },
            status=status.HTTP_200_OK
        )

    @action(detail=True, methods=['post', 'patch'])
    def discharge(self, request, pk=None):
        """
        Custom action to mark patient as discharged
        URL: POST /api/patients/{id}/discharge/
        """
        patient = self.get_object()

        if patient.status == 'Discharged':
            return Response(
                {
                    'message': 'Patient is already discharged'
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        patient.status = 'Discharged'
        patient.save()

        serializer = self.get_serializer(patient)

        return Response(
            {
                'message': f'Patient "{patient.name}" marked as discharged',
                'data': serializer.data
            },
            status=status.HTTP_200_OK
        )
