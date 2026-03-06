const Key = (
    { onPress, value, className = "" }:
        { onPress?: () => void, value: string , color?: string, className?: string }) => {

    const orangeElements = ['/', '*', '-', '+', '=']
    const isOrange=(value:string) => orangeElements.includes(value)
    return (
        <div className={`min-w-18 min-h-18 rounded-sm py-auto font-semibold text-md flex items-center justify-center ${isOrange(value) ? "bg-orange-600" : "bg-gray-100 text-black"} border border-gray-300 ${className}`} onClick={onPress}>
            {value}
        </div>
    )
}


export default Key
