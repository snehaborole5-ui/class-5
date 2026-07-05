class InstagramProfile {
    constructor(isPrivate) {
        this.isPrivate = isPrivate;
    }

    viewPhotos(isFollowing) {
        if (this.isPrivate === true && isFollowing === false) {
            console.log("This Account is Private. Follow to see photos.");
        } else {
            console.log("Access Granted! Loading photos...");
        }
    }
}

const userProfile = new InstagramProfile(true);
userProfile.viewPhotos(false);
userProfile.viewPhotos(true);