import SearchItem from "./SearchItem"

export default function SearchList({items}){

  const styles = {
    listStyle:'none'
  }

  console.log(items)

  return(
    <ul style={styles}>
      {items.map(item => <SearchItem item={item}/>)}
    </ul>
  )
}