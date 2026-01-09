import React from 'react'

interface ActionInterface {
    handleClick: () => void,
    type: any,
    className: string

}

const Action = ({ handleClick, type, className }: ActionInterface) => {
    return (
        <div className={className} onClick={handleClick}>{type}</div>
    )
}

export default Action