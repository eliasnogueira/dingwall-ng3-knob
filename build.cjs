const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const root = __dirname
const read = p => fs.readFileSync(path.join(root,p),'utf8')
const source = read('src/geometry.js')
const model = vm.runInNewContext(source+'\nngModel()')
const stl = Buffer.from(model.binary(model.mesh(2),'Knob NG3 2_medium'))
const html = read('src/layout.html').replace('/*GEOM*/',()=>source)
const check = process.argv.includes('--check')
for (const [file,data] of [['models/NG3-V2-Knob.stl',stl],['index.html',Buffer.from(html)]]) {
  const dst = path.join(root,file)
  if (check) {
    if (!fs.readFileSync(dst).equals(data)) throw Error('Mismatch in '+file)
  } else fs.writeFileSync(dst,data)
  console.log(file,check?'OK':'built')
}
