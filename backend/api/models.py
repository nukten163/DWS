from django.db import models

class WorkSession(models.Model):
    name = models.CharField(max_length=255, blank=True, null=True)
    focus_duration_seconds = models.IntegerField()
    rest_duration_seconds = models.IntegerField()
    completed = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name or 'Session'} on {self.created_at.date()}"
