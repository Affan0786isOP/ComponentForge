// These reviewed examples are bundled as text. The sandbox runs one on demand.
export const examples = {
  "shadcn/button": [
    'import {Button} from "./button"',
    'return <Button onClick={toggle}>{active?"Saved":"Save changes"}</Button>',
  ],
  "shadcn/dialog": [
    'import {Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription} from "./dialog"',
    "return <Dialog><DialogTrigger>Details</DialogTrigger><DialogContent><DialogTitle>ComponentForge</DialogTitle><DialogDescription>Press Escape to close.</DialogDescription></DialogContent></Dialog>",
  ],
  magicui: [
    'import {AnimatedBeam} from "./animated-beam"',
    'const a=useRef(null),b=useRef(null),wrap=useRef(null);return <div ref={wrap} style={{position:"relative",width:"80%",display:"flex",justifyContent:"space-between"}}><button ref={a} onClick={toggle}>A</button><button ref={b}>B</button><AnimatedBeam containerRef={wrap} fromRef={a} toRef={b} reverse={active}/></div>',
  ],
  bklit: [
    'import {LineChart,Line} from "./line-chart"',
    'return <div style={{width:"90%",maxWidth:400}}><LineChart data={data} animationDuration={reduce?0:500}><Line dataKey="value" stroke="#6276ff"/></LineChart></div>',
  ],
  motion: [
    'import {FadeUp} from "./fade-up"',
    "return <FadeUp key={String(active)}><button onClick={toggle}>Replay</button></FadeUp>",
  ],
  radix: [
    'import {Switch} from "radix-ui"',
    'return <Switch.Root checked={active} onCheckedChange={toggle}>Updates {active?"on":"off"}</Switch.Root>',
  ],
  floating: [
    'import {useFloating,offset} from "@floating-ui/react"',
    "const {refs,floatingStyles}=useFloating({middleware:[offset(10)]});return <><button ref={refs.setReference} onClick={toggle}>Hint</button>{active&&<span ref={refs.setFloating} style={floatingStyles}>Floating content</span>}</>",
  ],
  recharts: [
    'import {LineChart,Line,Tooltip} from "recharts"',
    'return <LineChart width={260} height={170} data={data}><Line dataKey="value" stroke="#6276ff" isAnimationActive={!reduce}/><Tooltip/></LineChart>',
  ],
  embla: [
    'import useEmbla from "embla-carousel-react"',
    'const [ref,api]=useEmbla({loop:true});return <div style={{width:200,textAlign:"center"}}><div ref={ref} style={{overflow:"hidden"}}><div style={{display:"flex"}}>{[1,2,3].map(n=><p key={n} style={{flex:"0 0 100%"}}>Slide {n}</p>)}</div></div><button onClick={()=>api?.scrollNext(reduce)}>Next</button></div>',
  ],
  dndkit: [
    'import {DndContext,useDraggable} from "@dnd-kit/core";function Handle(){const {attributes,listeners,setNodeRef,transform}=useDraggable({id:"tile"});return <button ref={setNodeRef} {...attributes} {...listeners} style={{transform:transform?"translate("+transform.x+"px,"+transform.y+"px)":""}}>Drag me</button>}',
    "return <DndContext><Handle/></DndContext>",
  ],
  sonner: [
    'import {Toaster,toast} from "sonner"',
    'return <><Toaster/><button onClick={()=>toast("Saved")}>Notify</button></>',
  ],
  rhf: [
    'import {useForm} from "react-hook-form"',
    'const {register,watch}=useForm();return <label>Name <input {...register("name")}/> {watch("name")}</label>',
  ],
  "tanstack-table": [
    'import {useTable} from "@tanstack/react-table"',
    'const table=useTable({features:{},data,columns:[{accessorKey:"value"}]});return <table><tbody>{table.getCoreRowModel().rows.slice(0,4).map(row=><tr key={row.id}><th>Day {row.index+1}</th><td>{row.original.value}</td></tr>)}</tbody></table>',
  ],
  "tanstack-virtual": [
    'import {useVirtualizer} from "@tanstack/react-virtual"',
    'const parent=useRef(null);const v=useVirtualizer({count:1000,getScrollElement:()=>parent.current,estimateSize:()=>36});return <div tabIndex={0} ref={parent} style={{overflow:"auto",height:144,width:200}}><div style={{height:v.getTotalSize(),position:"relative"}}>{v.getVirtualItems().map(i=><div key={i.key} style={{position:"absolute",top:i.start}}>Item {i.index+1}</div>)}</div></div>',
  ],
  "react-aria": [
    'import {Button} from "react-aria-components"',
    'return <Button onPress={toggle}>{active?"Pressed":"Press me"}</Button>',
  ],
  panels: [
    'import {Group,Panel,Separator} from "react-resizable-panels"',
    'return <Group orientation="horizontal" style={{height:110}}><Panel>Left</Panel><Separator style={{background:"#6276ff",width:8}}/><Panel>Right</Panel></Group>',
  ],
  r3f: [
    'import {Cube} from "./cube"',
    'if(!active)return <button onClick={toggle}>Start 3D preview</button>;const gl=document.createElement("canvas").getContext("webgl2");gl?.getExtension("WEBGL_lose_context")?.loseContext();return gl?<div style={{width:260,height:200}}><Cube/></div>:<p>WebGL 2 unavailable on this device</p>',
  ],
  autoanimate: [
    'import {useAutoAnimate} from "@formkit/auto-animate/react"',
    "const [parent]=useAutoAnimate({duration:reduce?0:240});return <div ref={parent}><button onClick={toggle}>Toggle details</button>{active&&<p>Additional detail</p>}</div>",
  ],
};
