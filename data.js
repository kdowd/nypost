//https://api.nytimes.com/svc/books/v3/lists/current/hardcover-fiction.json?api-key=qP4KlCfHqbQsMqufQWazge6iddqLQPlZ



async function getTheData(){
    let response = await fetch('https://api.nytimes.com/svc/books/v3/lists/current/hardcover-fiction.json?api-key=qP4KlCfHqbQsMqufQWazge6iddqLQPlZ');
    let data = await response.json();
    
    // check if we have data
 if (data?.results?.books.length > 0) {
      loopTheBooks(data.results.books)
 }
  
}


function loopTheBooks(booksList) {
 let wrapper = document.querySelector(".books-list");


 booksList.forEach(  function( item ){ 
    wrapper.innerHTML += ` <div class="card">
          <header>${item.title} </header>
          <main>
            <p>${item.description}</p>
            <img class="card-img" src=${item.book_image} alt="" />
          </main>
          <footer>${item.author}</footer>
        </div>  `
 
 }  );
}

getTheData();