(()=>{
    const json_path = "/json/p2_list/list.json"
    const p2 = document.getElementById("page2")
    const ls = document.createElement("div")
    ls.id = "p2_list"
    const cn = document.createElement("div")
    cn.id = "p2l_cont"
    // get the list json file and render it.
    let req = new XMLHttpRequest()
    req.open("get", json_path)
    req.send(null)
    req.onload = () => {
        if (req.status == 200) {
            const list = JSON.parse(req.responseText)
            //console.log(list.length)
            for (let i=0; i<list.length; i++) {
                const item = document.createElement("div")
                item.className = "p2l_item"
                item.id = "pi_"+list[i]["id"]
                item.tabIndex = "0"
                const cont = document.createElement("div")
                cont.className = "pi_cont"
                const icon = document.createElement("div")
                icon.className = "pc_icon"
                icon.innerHTML = "<img src='"+list[i]["icon"]+"'/>"
                const text = document.createElement("div")
                text.className = "pc_text"
                text.innerHTML = "<div>"+list[i]["title"]+"</div><span>"+list[i]["desc"]+"</span>"
                cont.appendChild(icon)
                cont.appendChild(text)
                item.appendChild(cont)
                cn.appendChild(item)
                item.addEventListener("mouseup",()=>{
                    eval(list[i]["func"])
                })
                item.addEventListener('keydown', (event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        eval(list[i]["func"])
                    }
                })
            }
            // append the list.
            ls.appendChild(cn)
            p2.appendChild(ls)
        }
    }
})()
function p2l_sc(name,func) {
    xmlpage('p3/'+name,func)
    window.history.pushState({page:1},"","/"+name)
    title_update()
}

const default_title = "WZQ'02's site"
const title_list = {"bl":"Blog","fs":"Files","pr":"Projects","de":"Games and Tools","ab":"About"}
//镜像站后缀：只在 github.io 域名下追加
const is_mirror = window.location.hostname.indexOf('.github.io')!=-1
function mirror_suffix() {
    return is_mirror ? " "+i18nextify.i18next.t("(Mirror)") : ""
}

function title_update() {
    let ptn = window.location.pathname
    let or_t = default_title
    setTimeout(()=>{
        if (ptn != "/") {
            or_t = title_list[ptn.slice(1,3)]+" | " + default_title
        }
        document.title = i18nextify.i18next.t(or_t) + mirror_suffix()
    },50)
}
//首次加载时也走 title_update（保证镜像后缀不丢失，且与路由切换用同一逻辑）
window.addEventListener('load',title_update)

