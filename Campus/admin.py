
from django.contrib import admin
from .models import Item, Claim, UserProfile


@admin.register(Item)
class ItemAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'name',
        'item_type',
        'category',
        'location',
        'date_reported',
    )
    list_filter = ('item_type', 'category')
    search_fields = ('name', 'category', 'location')


@admin.register(Claim)
class ClaimAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'full_name',
        'admission_number',
        'item',
        'status',
        'user',
        'submitted_at',
    )

    list_filter = ('status', 'submitted_at')

    search_fields = (
        'full_name',
        'admission_number',
        'email',
        'phone',
    )

    list_editable = ('status',)


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'full_name',
        'admission_number',
        'phone',
    )
    search_fields = ('full_name', 'admission_number', 'phone')
