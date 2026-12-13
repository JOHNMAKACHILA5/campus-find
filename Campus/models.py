
from django.db import models
from django.contrib.auth.models import User


class Item(models.Model):
    ITEM_TYPES = [
        ('Lost', 'Lost'),
        ('Found', 'Found'),
    ]

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='campusfind_items',
        null=True,
        blank=True
    )

    name = models.CharField(max_length=200)
    category = models.CharField(max_length=100)
    item_type = models.CharField(max_length=10, choices=ITEM_TYPES)
    location = models.CharField(max_length=200)
    contact = models.CharField(max_length=20)
    date_reported = models.DateField()
    description = models.TextField()
    image = models.ImageField(upload_to='items/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class Claim(models.Model):
    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Approved', 'Approved'),
        ('Rejected', 'Rejected'),
    ]

    item = models.ForeignKey(
        Item,
        on_delete=models.CASCADE,
        related_name='claims'
    )

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='campusfind_claims',
        null=True,
        blank=True
    )

    full_name = models.CharField(max_length=200)
    admission_number = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)
    email = models.EmailField()
    explanation = models.TextField()

    status = models.CharField(
        max_length=10,
        choices=STATUS_CHOICES,
        default='Pending'
    )

    submitted_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.full_name} - {self.item.name}"


class UserProfile(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='profile'
    )

    full_name = models.CharField(max_length=200)
    admission_number = models.CharField(max_length=100, unique=True)
    phone = models.CharField(max_length=20)

    def __str__(self):
        return self.full_name
