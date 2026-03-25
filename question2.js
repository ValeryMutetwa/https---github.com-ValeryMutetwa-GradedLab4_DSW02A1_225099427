 /** get all the pics*/
let my_pics = document.querySelectorAll('#pics img');

 /** get favorites section*/
let my_favorites = document.getElementById('favorites');

 /** actions list*/
let my_actions = document.getElementById('actions');

 /** lloop through each pic*/
for (let i = 0; i < my_pics.length; i++) {

    my_pics[i].addEventListener('click', function () {

         /** move the pic to favorites*/
        my_favorites.appendChild(this);

        /**  add something to my actions list*/
        let picture = document.createElement('li');
        picture.textContent = this.src + " was moved" + " to favorites";
        my_actions.appendChild(picture);

          /** add an action message*/
         let remove_picture = document.createElement('li');
            remove_picture.textContent = this.src + " was removed" + " from favorites";
            my_actions.appendChild(remove_picture);

         /**adding new fucntion that will remove the pics */
        this.addEventListener('click', function removeFromFavorites() {
            /**  remove the pic from favorites*/
            my_favorites.removeChild(this);

           
           

        });

    });

}