
const Footer= () =>{
    return(
        <section className="w-[95%] mx-auto my-10 mb-5 pt-5 pb-5 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-xl">
        <div className="flex justify-center items-center h-full flex-col">
            <h1 className="text-center opacity-40 font-bold mb-3">
                <span className="block max-w-[100%] text-[10vw] items-end sm: text-[8vw] bg-clip-text text-transparent bg-gradient-to-b from-white/8 to-black/20 drop-shadow-7xl">TENTIMESBETTER</span>
                </h1>
        </div>
        <p className="text-center w-full m-auto font-bold text-orange-500">© 2024 TenTimesBetter. All rights reserved.</p>  
        </section>
    )
}
export default Footer;