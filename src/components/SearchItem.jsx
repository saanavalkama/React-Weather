import { useNavigate } from 'react-router-dom'
import styles from './SearchItem.module.css'


export default function SearchItem({item}){

  const navigate = useNavigate()



  function handleClick(){
    navigate(`?lat=${item.latitude}&lng=${item.longitude}`)
  }

  if(item){
    return(
      <li className={styles.item}>
        <p>{item.city}</p>
        <button onClick={handleClick}>check weather</button>  
      </li>
    )
  }



  
}