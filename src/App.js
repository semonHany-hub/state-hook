import './App.css';
import ArrayStateHook from './components/arrayStateHook';
import CounterStateHook from './components/counterStateHook';
import NameStateHook from './components/nameStateHook';

function App() {
  return (
    <div className="App">
      <h2>useState Hook with number counter</h2>
      <CounterStateHook></CounterStateHook>
      <br/><br/>

      <h2>useState Hook with object name</h2>
      <NameStateHook></NameStateHook>
      <br/><br/>

      <h2>useState Hook with digits array</h2>
      <ArrayStateHook></ArrayStateHook>
    </div>
  );
}

export default App;
