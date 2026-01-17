import {useState} from "react";
import './App.css'
import data from './data.json'

function App() {
    const [search, setSearch] = useState("")
    const set = new Set()
    const [checkedItems, setCheckedItems] = useState([])
    function handleCheckedItems(e) {
        const { value, checked } = e.target
        setCheckedItems((prev, current) => {

            return checked?[...prev, value] : prev.filter((v) => v!=value )
        })
    }
    return (
        <>
            <div className="bg-amber-400">
                <div >header</div>
                <input className="" type="text" placeholder="Search..."  value = {search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <div className="flex w-[95%] m-auto">
                <div className="w-[16%] h-200 bg-white border-2 flex flex-col">
                    {data.inventory.map((item, index) => {
                        if(!set.has(item.product.category.name)) {
                            set.add(item.product.category.name)
                                return (
                                <>
                                    <label key={index}>
                                        <input key={index} type="checkbox" value={item.product.category.name} checked={checkedItems.includes(item.product.category.name)} onChange={handleCheckedItems} />
                                        <span> {item.product.category.name}</span>
                                    </label>
                                </>
                                )
                        }
                    })}
                </div>
                <div className="w-[84%] h-atuo bg-white border-2 flex flex-wrap">
                    {data.inventory.map((item, index) => {
                        if((item.product.name.includes(search) || item.product.category.name.includes(search)) && ( checkedItems.includes(item.product.category.name)) || checkedItems.length == 0 ) {
                            return (
                                <div key={index} className="w-[280px] h-[360px] bg-blue-400 m-1 rounded-[10px]">
                                    <img src={item.product.media.thumbnail}/>
                                    <div>{item.product.name}</div>
                                    <div>{item.product.brand}</div>
                                    <div>{item.product.category.name}</div>
                                    <div>{item.product.rating.value}⭐ {item.product.rating.count}(Review)</div>
                                    <div>{item.store.storeName}</div>
                                </div>
                            )
                        }
                    })}
                </div>
            </div>
        </>
    )
}
export default App