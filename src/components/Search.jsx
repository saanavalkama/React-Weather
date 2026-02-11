import {useState} from 'react'
import { useAutoComplete } from '../hooks/useAutoComplete'
import SearchList from './SearchList'
import Spinner from './Spinner'
import styles from './Search.module.css'


export default function Search(){

  const [query, setQuery] = useState('')

  const {autocomplete = [], loading: loadingAutocomplete} = useAutoComplete(query)

  console.log(autocomplete)

  
  return(
    <div className={styles.search}>
      <input
        type="search"
        value={query}
        onChange={(e)=>setQuery(e.target.value)}
        aria-label='Serach location'
        placeholder='search city'

      />
      {loadingAutocomplete && <Spinner />}
      {!loadingAutocomplete && query.length > 0 && (
        autocomplete.length > 0 ? (
          <SearchList items={autocomplete} />
        ) : (
          <EmptyResult />
        )
      )}
    </div>
    
  )
}

function EmptyResult(){
  return(
    <p>No matching results</p>
  )
}

