class Permissions:
    def __init__(self, user):
        self.user = user

    def can_create(self):
        return self.user.is_authenticated

    def can_read(self, obj):
        return self.user.is_authenticated

    def can_update(self, obj):
        return self.user.is_authenticated

    def can_delete(self, obj):
        return self.user.is_authenticated
    
    def can_share(self, obj):
        return self.user.is_authenticated
    
    def can_upload(self, obj):
        return self.user.is_authenticated
    
    def can_download(self, obj):
        return self.user.is_authenticated
    
    def can_comment(self, obj):
        return self.user.is_authenticated
    
    def can_like(self, obj):
        return self.user.is_authenticated
    
    def can_tag(self, obj):
        return self.user.is_authenticated
    
    def can_view(self, obj):
        return self.user.is_authenticated
    
    def can_edit(self, obj):
        return self.user.is_authenticated
    
    def can_manage(self, obj):
        return self.user.is_authenticated
    
    def can_publish(self, obj):
        return self.user.is_authenticated
    
    def can_unpublish(self, obj):
        return self.user.is_authenticated
    
    def can_archive(self, obj):
        return self.user.is_authenticated
    
    def can_unarchive(self, obj):
        return self.user.is_authenticated
    
    def can_lock(self, obj):
        return self.user.is_authenticated
    


# Example usage
# if __name__ == "__main__":
#     from user import User
#     user = User("user1")
#     permissions = Permissions(user)
#     print(permissions.can_create())  # Outputs: True
#     print(permissions.can_read("example"))  # Outputs: True
#     print(permissions.can_update("example"))  # Outputs: True
#     print(permissions.can_delete("example"))  # Outputs: True
    