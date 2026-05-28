const fs = require('fs')
const path = require('path')

const roots = [
  path.join(__dirname, '../src/views/web/applStatic'),
  path.join(__dirname, '../src/views/web/applDyn')
]

function walk(dir, out) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name)
    if (fs.statSync(p).isDirectory()) walk(p, out)
    else if (/^appl.*\.vue$/i.test(name)) out.push(p)
  }
}

const files = []
roots.forEach((r) => walk(r, files))

files.forEach((f) => {
  let s = fs.readFileSync(f, 'utf8')
  s = s.replace(/field: 'APPL_REGNO', headerName: '공고번호'/g, "field: 'APPL_NO', headerName: '공고번호'")
  s = s.replace(/field: 'APPL_REG_NO', headerName: '공고번호'/g, "field: 'APPL_NO', headerName: '공고번호'")
  s = s.replace(/field: 'APPL_NO', headerName: '지원번호'/g, "field: 'APPL_REG_NO', headerName: '지원번호'")
  s = s.replace(/searchData\.applRegno/g, 'searchData.applNo')
  s = s.replace(/searchData\.applRegNo/g, 'searchData.applNo')
  s = s.replace(/applRegno:/g, 'applNo:')
  s = s.replace(/applRegNo:/g, 'applNo:')
  s = s.replace(/\{ applRegno:/g, '{ applNo:')
  s = s.replace(/\{ applRegNo:/g, '{ applNo:')
  s = s.replace(/import \{ exportGridRowsToExcel \} from '@\/utils\/excel'\r?\n/g, '')
  if (!s.includes('downloadApplGridExcel')) {
    s = s.replace(
      /import \{ filterApplDataColumns \} from '@\/utils\/applGridSupport'/,
      "import { filterApplDataColumns, downloadApplGridExcel } from '@/utils/applGridSupport'"
    )
  }
  s = s.replace(/exportGridRowsToExcel\(/g, 'downloadApplGridExcel(')
  fs.writeFileSync(f, s, 'utf8')
  console.log('patched', path.basename(f))
})
