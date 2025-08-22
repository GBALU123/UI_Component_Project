import { DataTable } from './Components/DataTable/DataTable'
import { InputField } from './Components/InputField/Inputfield'
import './App.css'

function App() {
  return (
    <>
      <InputField/>
      <DataTable data={[]} columns={[]}/>
    </>
  )
}

export default App
