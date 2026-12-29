import React, { useEffect, useState } from "react";
import axios from "axios";

const url = "https://www.themealdb.com/api/json/v1/1";

function useRecipes(query = "", id = "") {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);

        let apiUrl;

        if(query.trim()) {
            apiUrl = `${url}/search.php?s=${encodeURIComponent(query)}`;
        } else {
           apiUrl = `${url}/lookup.php?i=${encodeURIComponent(id)}`; 
        }

        axios
            .get(apiUrl)
            .then((response) => {
                setLoading(false);
                setData(response.data.meals ?? []);
            })
            .catch((err) => {
                setLoading(false);
                setError("Something went wrong while fetching recipes.");
            })
    }, [query, id]);

    return {data, loading, error}
}

export default useRecipes;