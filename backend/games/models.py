from django.db import models

class Game(models.Model):
    title = models.CharField(max_length=200)
    developer = models.CharField(max_length=150)
    genre = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=7, decimal_places=2)
    release_date = models.DateField()
    description = models.TextField(blank=True)
    stock = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title
