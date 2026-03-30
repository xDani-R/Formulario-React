import React from 'react'
import './Formulario.css'


const Alert = ({ mensaje, type }) => {
    return (

        <div className={type}>
            <p>
                {`${mensaje}`} 
            </p>
        </div>
    )
}

export default Alert;