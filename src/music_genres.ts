//https://en.wikipedia.org/wiki/List_of_music_genres_and_styles


let music_genres=["Pop","Rock","Hip Hop","Rap","Country","80s Pop","EDM","Video Game Music","Reggaeton","Dance","Metal","Electronic","K-Pop","Anime","J-Pop","Movie Soundtrack","Classic Rock","Pop-Punk","Disco","Thrash Metal","Power Metal","Phonk","TikTok Edit Music","Meme Music","Theater Music","Opera"];
music_genres.sort();

//Create datalist where each option holds a music genre
let music_genres_datalist=document.getElementById("music_genres") as HTMLDataListElement;
for(let music_genre of music_genres)
{
    let music_genre_option=document.createElement("option");
    music_genres_datalist.appendChild(music_genre_option);

    music_genre_option.innerHTML=music_genre;
    music_genre_option.value=music_genre;
}