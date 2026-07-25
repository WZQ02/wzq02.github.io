function createxmlwindow(name,size,isdrag,allowfscr,src_dom,title,exec) {
    createwindow("xml",1,size,1,isdrag,allowfscr,src_dom)
    // 激活loadingbar
    loadbarstart()
    let req = new XMLHttpRequest()
    req.open("get", "/xml/"+name+".xml")
    req.send(null)
    req.onload = () => {
        //去除loadingbar
        loadbarend()
        if (req.status == 200) {
            renderxmlwindow(req.responseText,title,exec)
        } else {
            renderxmlwindow("<h2>没有找到指定的文档……(ﾟДﾟ≡ﾟдﾟ)!?</h2>")
        }
    }
}
function renderxmlwindow(content,t,e,forpage) {
    let cur
    const inn = document.createElement("div")
    inn.className = "wn_text"
    if (forpage) {
        cur = document.getElementById("xmlpage")
        inn.className += " p3"
    } else {
        cur = document.getElementsByClassName("window")[0]
    }
    if (t) {
        content = "<h1>"+t+"</h1>"+content
    }
    inn.innerHTML = content
    inn.style.animation = "appear .25s"
    cur.appendChild(inn)
    eval(e)

    //add animation for shortcuts_container
    const cont = document.getElementById("shortcuts_container") || document.getElementById("container2")
    if (cont) {
        // 3. 拿到该容器下的所有直接子元素（即一条条的内容）
        const items = cont.children;
        
        // 4. 自动遍历子元素，动态注入动画类名和延迟时间
        Array.from(items).forEach((item, index) => {
        // 计算延迟：每多一个元素，延迟增加 0.02 秒（可根据喜好调整快慢）
        const delay = index * 0.02; 
        
        // 直接通过 JS 给元素注入 CSS 动画延迟时间
        item.style.animationDelay = `${delay}s`;
        
        // 拍上我们在 CSS 里写好的全局动画类名
        item.classList.add('auto-fade-in-up');
        });
    }
}