from django.contrib import admin
from .models import Hostel, Room

class RoomInline(admin.TabularInline):
    model = Room
    extra = 0

class HostelAdmin(admin.ModelAdmin):
    list_display = ('name', 'gender', 'total_rooms', 'status')
    list_filter = ('gender', 'status')
    search_fields = ('name',)
    inlines = [RoomInline]

class RoomAdmin(admin.ModelAdmin):
    list_display = ('room_number', 'hostel', 'bed_capacity', 'occupied_beds', 'available_beds')
    list_filter = ('hostel',)
    search_fields = ('room_number', 'hostel__name')

admin.site.register(Hostel, HostelAdmin)
admin.site.register(Room, RoomAdmin)