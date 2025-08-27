export async function getData(url: string) {
    try{
        let req = await fetch(url)

        if(!req.ok){
            throw new Error("Something went wrong")
        }

        let data = await req.json()

        return data
    }catch(error){
        console.log(error);
    }finally{
        //stop loading
    }
}