import StackIcon from './StackIcon'
import StackTag from './StackTag'

type Props ={
    children:string,
    stack:string[],
    index:number,
}
const StackCard = ({children,stack,index}:Props) => {
  return (
    <div className='bg-surface transition-colors ease-in px-4 py-3 border-2 border-border'>
        <div className='border-b-2 border-border pb-3 mb-2 flex justify-between items-center'>
            <div className='flex items-center gap-2 font-medium text-base'>
                <StackIcon name={children} className='h-5 w-5' />
                {children}
            </div>
            <span className='text-muted-foreground text-xs font-mono'>0{index+1}</span>
        </div>
        <div className='grid gap-2 grid-cols-2 mt-5'>
            {stack && stack.map((item)=><StackTag key={item}>{item}</StackTag>)}

        </div>
    </div>
  )
}

export default StackCard
