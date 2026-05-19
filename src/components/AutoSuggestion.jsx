
import React, { useState, useEffect, useRef } from 'react';

const AutoSuggestion = () => {
    const [query, setQuery]  = useState('');
    const [result, setResult]  = useState([]);
    const [loading, setLoading] = useState(false);

    //cache
    const cache = useRef({});
    const controllerRef = useRef(null);


    useEffect(()=>{
        const updatedQuery = query?.trim();
        //early exit good optimisation
        if(updatedQuery?.length === 0){
            setResult([]);
            return;
        } 

        //debouncing
        const timer = setTimeout(()=>{
            fetchProducts(updatedQuery);
            // .then(res =>{
            //     alert(res);
            // })
        }, 500);
        
        return () =>{
            clearTimeout(timer);
        };
    },[query])

    async function fetchProducts(searchQuery) {
        try {
            if (cache.current[searchQuery]) {
                console.log('serving from cache');
                setResult(cache.current[searchQuery]);
                return;
            }

            if (controllerRef.current) {
                controllerRef.current.abort();
            }

            //new controller
            controllerRef.current = new AbortController();

            setLoading(true);

            const res = await fetch(`https://dummyjson.com/products/search?q=${searchQuery}`,
            {
                signal: controllerRef.current.signal,
            });
            const data = await res.json();

            //cache reponse
            cache.current[searchQuery] = data.products;
            setResult(data.products);
        } catch (e) {
            if(e.name !== 'AbortError'){
                console.log(e);
            }
        }finally{
            setLoading(false);
        }
    }
    const onChnageHandling = (event) =>{
        setQuery(event.target.value);
    }
    return (
        <section>
            <h3>Ecommerce : Search Products</h3>
            <input type="text" value={query} placeholder='Search Product' onChange={onChnageHandling} />
            {loading && <h4>Loading...</h4>}
            <div>
                {
                    result?.map((product) => {
                        return (
                            <div key={product.id}>
                                <img src={product.thumbnail} alt={product.title} />
                                <p>{product.description}</p>
                                <h5>{product.price}</h5>
                            </div>
                        );
                    })
                }
            </div>
        </section>
    );
}

export default AutoSuggestion;
