import React, { useState } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'

const Add = ({token}) => {

  const [image1,setImage1] = useState(false)
  const [image2,setImage2] = useState(false)
  const [image3,setImage3] = useState(false)
  const [image4,setImage4] = useState(false)

  const [name,setName] = useState('')
  const [description,setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState("")
  const [subCategory, setSubCategory] = useState("")
  const [bestSeller, setBestSeller] = useState(false)
  const [sizes, setSizes] = useState([])

  const onSubmitHandler = async (e)=>{
    e.preventDefault();

    try {

      const formData = new FormData()

      formData.append("name",name)
      formData.append("description",description)
      formData.append("price",price)
      formData.append("category",category)
      formData.append("subCategory",subCategory)
      formData.append("bestSeller",bestSeller)
      formData.append("sizes",JSON.stringify(sizes))

      image1 && formData.append("image1",image1)
      image2 && formData.append("image2",image2)
      image3 && formData.append("image3",image3)
      image4 && formData.append("image4",image4)

      const response = await axios.post(backendUrl+"/api/product/add",formData,{headers:{token}})

      if (response.data.success) {
        toast.success(response.data.message)
        setName('')
        setDescription('')
        setImage1(false)
        setImage2(false)
        setImage3(false)
        setImage4(false)
        setPrice('')
        setCategory('')
        setSubCategory('')
        setSizes([])
        setBestSeller(false)
      }
      else{
        toast.error(response.data.message)
      }
      
    } catch (error) {
      console.log(error);
      toast.error(error.message)
      
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col w-full items-start gap-3'>
      <div>
        <p className='mb-2'>Upload Image</p>

        <div className='flex gap-2'>
          <label htmlFor="image1">
            <img className='w-20' src={!image1 ? assets.upload_area : URL.createObjectURL(image1)} alt="" />
            <input onChange={(e)=>{setImage1(e.target.files[0])}} type="file" id='image1' hidden />
          </label>
          <label htmlFor="image2">
            <img className='w-20' src={!image2 ? assets.upload_area : URL.createObjectURL(image2)} alt="" />
            <input onChange={(e)=>{setImage2(e.target.files[0])}} type="file" id='image2' hidden />
          </label>
          <label htmlFor="image3">
            <img className='w-20' src={!image3 ? assets.upload_area : URL.createObjectURL(image3)} alt="" />
            <input onChange={(e)=>{setImage3(e.target.files[0])}} type="file" id='image3' hidden />
          </label>
          <label htmlFor="image4">
            <img className='w-20' src={!image4 ? assets.upload_area : URL.createObjectURL(image4)} alt="" />
            <input onChange={(e)=>{setImage4(e.target.files[0])}} type="file" id='image4' hidden />
          </label>
        </div>
      </div>

      <div className='w-full'>
        <p className='mb-2'>Product name</p>
        <input onChange={(e)=>{setName(e.target.value)}} value={name} className='w-full max-w-[500px] px-3 py-2' type="text" placeholder='Type here' required/>
      </div>

      <div className='w-full'>
        <p className='mb-2'>Product description</p>
        <textarea onChange={(e)=>{setDescription(e.target.value)}} value={description} className='w-full max-w-[500px] px-3 py-2' type="text" placeholder='Write content here' required/>
      </div>

      <div className='flex flex-col sm:flex-row gap-2 w-full sm:gap-8'>
        <div>
          <p className='mb-2'>Product category</p>
          <select onChange={(e)=>{setCategory(e.target.value)}} className='w-full px-3 py-2' required>
            <option value="">Select Category</option>
            <option value="Serum">Serum</option>
            <option value="Moisturizer">Moisturizer</option>
            <option value="Cleanser">Cleanser</option>
            <option value="Sunscreen">Sunscreen</option>
            <option value="Toner">Toner</option>
            <option value="Eye Care">Eye Care</option>
            <option value="Mask">Mask</option>
            <option value="Treatment">Treatment</option>
          </select>
        </div>

        <div>
          <p className='mb-2'>Sub category</p>
          <select onChange={(e)=>{setSubCategory(e.target.value)}} className='w-full px-3 py-2' required>
            <option value="">Select Sub Category</option>
            <option value="Face">Face</option>
            <option value="Eyes">Eyes</option>
            <option value="Night Care">Night Care</option>
            <option value="Treatment">Treatment</option>
            <option value="Makeup Remover">Makeup Remover</option>
          </select>
        </div>

        <div>
          <p className='mb-2'>Product Price</p>
          <input onChange={(e)=>{setPrice(e.target.value)}} className='w-full px-3 py-2 sm:w-[120px]' type="Number" placeholder='25'/>
        </div>
      </div>

      <div>
        <p className='mb-2'>Product Sizes/Volume</p>
        <div className='flex gap-3 flex-wrap'>
          <div onClick={()=>{setSizes(prev => prev.includes('15ml') ? prev.filter( item => item !== '15ml') : [...prev,'15ml'])}}>
            <p className={`${sizes.includes('15ml') ? "bg-slate-300" : "bg-pink-100"} px-3 py-1 cursor-pointer`}>15ml</p>
          </div>

          <div onClick={()=>{setSizes(prev => prev.includes('30ml') ? prev.filter( item => item !== '30ml') : [...prev,'30ml'])}}>
            <p className={`${sizes.includes('30ml') ? "bg-slate-300" : "bg-pink-100"} px-3 py-1 cursor-pointer`}>30ml</p>
          </div>

          <div onClick={()=>{setSizes(prev => prev.includes('50ml') ? prev.filter( item => item !== '50ml') : [...prev,'50ml'])}}>
            <p className={`${sizes.includes('50ml') ? "bg-slate-300" : "bg-pink-100"} px-3 py-1 cursor-pointer`}>50ml</p>
          </div>

          <div onClick={()=>{setSizes(prev => prev.includes('75ml') ? prev.filter( item => item !== '75ml') : [...prev,'75ml'])}}>
            <p className={`${sizes.includes('75ml') ? "bg-slate-300" : "bg-pink-100"} px-3 py-1 cursor-pointer`}>75ml</p>
          </div>

          <div onClick={()=>{setSizes(prev => prev.includes('100ml') ? prev.filter( item => item !== '100ml') : [...prev,'100ml'])}}>
            <p className={`${sizes.includes('100ml') ? "bg-slate-300" : "bg-pink-100"} px-3 py-1 cursor-pointer`}>100ml</p>
          </div>

          <div onClick={()=>{setSizes(prev => prev.includes('150ml') ? prev.filter( item => item !== '150ml') : [...prev,'150ml'])}}>
            <p className={`${sizes.includes('150ml') ? "bg-slate-300" : "bg-pink-100"} px-3 py-1 cursor-pointer`}>150ml</p>
          </div>

          <div onClick={()=>{setSizes(prev => prev.includes('200ml') ? prev.filter( item => item !== '200ml') : [...prev,'200ml'])}}>
            <p className={`${sizes.includes('200ml') ? "bg-slate-300" : "bg-pink-100"} px-3 py-1 cursor-pointer`}>200ml</p>
          </div>

          <div onClick={()=>{setSizes(prev => prev.includes('250ml') ? prev.filter( item => item !== '250ml') : [...prev,'250ml'])}}>
            <p className={`${sizes.includes('250ml') ? "bg-slate-300" : "bg-pink-100"} px-3 py-1 cursor-pointer`}>250ml</p>
          </div>

          <div onClick={()=>{setSizes(prev => prev.includes('500ml') ? prev.filter( item => item !== '500ml') : [...prev,'500ml'])}}>
            <p className={`${sizes.includes('500ml') ? "bg-slate-300" : "bg-pink-100"} px-3 py-1 cursor-pointer`}>500ml</p>
          </div>

          <div onClick={()=>{setSizes(prev => prev.includes('5 Pack') ? prev.filter( item => item !== '5 Pack') : [...prev,'5 Pack'])}}>
            <p className={`${sizes.includes('5 Pack') ? "bg-slate-300" : "bg-pink-100"} px-3 py-1 cursor-pointer`}>5 Pack</p>
          </div>

          <div onClick={()=>{setSizes(prev => prev.includes('10 Pack') ? prev.filter( item => item !== '10 Pack') : [...prev,'10 Pack'])}}>
            <p className={`${sizes.includes('10 Pack') ? "bg-slate-300" : "bg-pink-100"} px-3 py-1 cursor-pointer`}>10 Pack</p>
          </div>
        </div>
      </div>

      <div className='flex gap-2 mt-2'>
        <input onChange={()=>{ setBestSeller(prev => !prev)}} checked={bestSeller} type="checkbox" id="bestSeller" />
        <label className='cursor-pointer' htmlFor="bestSeller">Add to bestSeller</label>
      </div>

      <button type="submit" className='w-28 py-3 mt-4 bg-black text-white'>ADD</button>
    </form>
  )
}

export default Add
