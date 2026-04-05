export default function Chart() {
  return (
    <div className="bg-white p-5 text-black font-bold text-xl rounded shadow">
      <h3>Balance Trend</h3>
      <div className="flex h-32 items-end gap-5">
        {[20,40,30,60,50].map((h,i)=>(
          <div key={i} className="bg-blue-900 w-full" style={{height:`${h}%`}}/>
        ))}
      </div>
    </div>
  );
}