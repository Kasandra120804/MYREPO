from django.contrib import admin
from django.urls import path
from .views import EmployeeListCreateView, EmployeeRetrieveUpdateDestroyView, ProjectListCreateView, ProjectRetrieveUpdateDestroyView, DepartmentListCreateView, DepartmentRetrieveUpdateDestroyView


urlpatterns = [
    path('employee/', EmployeeListCreateView.as_view(), name='employee-list-create'),
    path('employee/<int:pk>/', EmployeeRetrieveUpdateDestroyView.as_view(), name='employee-detail'),

    path('project/', ProjectListCreateView.as_view(), name='project-list-create'),
    path('project/<int:pk>/', ProjectRetrieveUpdateDestroyView.as_view(), name='project-detail'),

     path('department/', DepartmentListCreateView.as_view(), name='department-list-create'),
    path('department/<int:pk>/', DepartmentRetrieveUpdateDestroyView.as_view(), name='department-detail'),

]