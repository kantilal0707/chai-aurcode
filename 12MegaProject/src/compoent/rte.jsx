import React from 'react'
import {Editor } from "@tinymce/tinymce-react"
import { Controller } from 'react-hook-form'

function rte({name, control , label , defaultValue = ""}) {
  return (
   <div className='w-full'>
    {label && <label className='inline-block mb-1 pl-1'>{label}</label>}
    <Controller
    name = {name || "content"}
    control={control}
    render={({field:{onChange}})=>(
       <Editor
       initialValue={defaultValue}
       init={{
        intialValue: defaultValue,
        
        height: 500,
        menubar: true,
        plugins:[
            'advlist autolink lists link image  charmap print preview anchor',
            'serchreplace visualblocks code full screeen',
            'insertdatetime media table paste code help wordcount '
            ,
            
            
        ],
        toolbar:[
            'undo redo | formatselect | bold italic undrline|\
             alignleft aligncenter alignright alignjustify|\
             bullist numlist outent indent| removeformal | help' 
              ]

       }}
       onEditorChange={onChange}
    
       />

       
    )

    }
    />

    
     </div>
  )
}

export default rte
