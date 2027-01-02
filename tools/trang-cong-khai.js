// Làm thư mục cho kho công khai (chỉ trang xem thử, không có mã nguồn gốc):
//   python3 build.py && npm i --prefix /tmp/terser terser && NODE_PATH=/tmp/terser/node_modules node tools/trang-cong-khai.js <thư mục ra>
// Trang xem thử được bỏ ghi chú, đổi tên biến cho gọn và khó đọc. Thư viện bên thứ ba giữ nguyên kèm ghi chú bản quyền.
const fs=require('fs'),path=require('path'),{minify}=require('terser');
const GOC=path.join(__dirname,'..'),VAO=path.join(GOC,'dist','xemthu'),RA=process.argv[2];
if(!RA){console.error('Thiếu thư mục ra');process.exit(1)}
// Các tên được ghép vào luồng dựng tệp Excel (src/excel.js, tepExcel) nên phải giữ nguyên
const GIU=['XLSX','FONT','BD','KO','kieu','kO','styleWS','sheetOf','dungWB'];
(async()=>{let s=fs.readFileSync(path.join(VAO,'index.html'),'utf8');
  const i=s.lastIndexOf('<script>')+8,j=s.lastIndexOf('</script>'),ma=s.slice(i,j);
  if(!ma.includes('const XEMTHU=true;'))throw new Error('Không đúng khối mã của bản xem thử');
  const r=await minify(ma,{compress:false,mangle:{reserved:GIU},format:{comments:false,ascii_only:false}});
  s=s.slice(0,i)+r.code.replace(/<\/script/gi,'<\\/script')+s.slice(j);
  s=s.replace(/<style>[\s\S]*?<\/style>/g,c=>c.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\n\s*\n+/g,'\n'));
  fs.mkdirSync(RA,{recursive:true});fs.writeFileSync(path.join(RA,'index.html'),s);fs.writeFileSync(path.join(RA,'.nojekyll'),'');
  fs.cpSync(path.join(VAO,'huongdan'),path.join(RA,'huongdan'),{recursive:true});fs.copyFileSync(path.join(VAO,'xemtruoc.jpg'),path.join(RA,'xemtruoc.jpg'));
  console.log('mã chính',ma.length>>10,'→',r.code.length>>10,'KB')})().catch(e=>{console.error(e);process.exit(1)});
