// Run from the extracted project with Git, Node.js and GitHub CLI installed.
const {execFileSync} = require('node:child_process')
const fs = require('node:fs')
process.chdir(__dirname)
function run(cmd,...args) {
  return execFileSync(cmd,args,{encoding:'utf8',stdio:['inherit','pipe','inherit']}).trim()
}
try {
  const owner = run('gh','api','user','--jq','.login')
  if(owner.toLowerCase()!=='anant23452') throw Error('Switch GitHub CLI to Anant23452 first.')
  const name = owner+'/Backend-Engineering'
  if(!fs.existsSync('.git')){
    run('git','init','-b','main')
    const files=['index.html','README.md','PROGRESS.md','ROADMAP.md','.nojekyll','.gitignore','deploy.cjs','01-performance','02-scalability','03-concurrency','04-distributed','05-database','06-api','07-security','08-architecture','PairDesk','FIELDWORK.md']
    run('git','add','--',...files)
    run('git','-c','user.name=Course author','-c','user.email=course@users.noreply.github.com','commit','-m','Publish backend course')
  }
  if(run('git','branch','--show-current')!=='main'||run('git','status','--porcelain')) throw Error('Use a clean, newly extracted course folder on main.')
  const remote = run('git','remote')
  if(!remote){
    run('gh','repo','create',name,'--public','--source=.','--remote=origin')
  }
  const url=run('git','remote','get-url','origin')
  if(!['https://github.com/'+name,'git@github.com:'+name].includes(url.replace(/\.git$/,'')))throw Error('Unexpected Git remote. No push attempted.')
  run('git','push','-u','origin','main')
  console.log('Pushed to https://github.com/'+name)
  const result=run('gh','api','--method','POST','repos/'+name+'/pages','-f','source[branch]=main','-f','source[path]=/','--jq','.html_url')
  console.log('Pages build requested. Check the resulting site at',result)
} catch(error) {
  console.error(error.message)
  process.exitCode=1
}
