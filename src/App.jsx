import './App.css'

import ContactList from './Components/ContactList/ContactList'
import ContactForm from './Components/ContactForm/ContactForm'
import SearchBox from './Components/SearchBox/SearchBox'
import { ContactProvider } from './context/ContactContext'


function App() {
  return (
    <div>
      <ContactProvider>
      <h1>Книга контактів</h1>
      <ContactForm/>
      <SearchBox/>
      <ContactList/>
      </ContactProvider>
    </div>
  )
}

export default App
