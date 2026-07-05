export async function getexternalbook(){
    const response = await fetch("https://openlibrary.org/books")
    if(!response){
        throw new Error('No se ha podido obtener el libro ');
    }
    const data = await response.json();
    return data;
}

export async function getexternalbookid(workId){
     const bookid = await getexternalbook();
     const book = bookid.find((book) => book.workId === workId);

     return book;

}