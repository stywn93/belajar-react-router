import {useParams} from "react-router";

export default function Images(){
    const params = useParams();
    return(
        <>
        <h1>Image</h1>
            <p>Image Page : {params['*']}</p>
        </>
    )
}