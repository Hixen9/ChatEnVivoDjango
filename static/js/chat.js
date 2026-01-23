$(function(){
    var url = 'ws://' + window.location.host + '/ws/room/' + room_id +'/'
    var chatSocket = new WebSocket(url)

    chatSocket.onopen = function(e){
        console.log('WEBSOCKET ABIERTO')
    }

    chatSocket.onclose = function(e){
        console.log('WEBSOCKET CERRADO')
    }
    
    chatSocket.onmessage = function(e){
        const data = JSON.parse(e.data)

        console.log(data.type)

        if(data.type === 'chat_message'){
            const msj = data.message
            const username = data.username
            const datetime = data.datetime
            document.querySelector('#boxMessages').innerHTML += 
            `<div class="alert alert-success" role="alert">
                ${msj}
                <div>
                    <small class="fst-italic fw-bold">${username}</small>
                    <small class="float-end">${datetime}</small>
                </div>
            </div>
            `
        }else if(data.type == 'user_list'){
            let userListHTML = ''
            for(const username of data.users){      
                const userClass = (username === user) ? 'list-group-item-success' : ''
                userListHTML += `<li class="list-group-item ${userClass}">@${username}</li>`    
            }
            document.querySelector('#usersList').innerHTML = userListHTML
        }
    }

    document.querySelector('#btnMessage').addEventListener('click', sendMessage)

    document.querySelector('#inputMessage').addEventListener('keypress', 
        function(e){
            if(e.keyCode == 13){
                sendMessage()
            }
        })
    function sendMessage(){
        var message = document.querySelector('#inputMessage')
        if(message.value.trim() !== ''){

            loadMessageHTML(message.value.trim())

            chatSocket.send(JSON.stringify({
                type:'chat_message',
                message:message.value.trim(),
            }))

            console.log(message.value.trim())

            message.value = ''
        }else{
            console.log('NO SE ENVIO EL MENSAJE')
        }
    }

    function loadMessageHTML(m){
        const dateObject = new Date()
        const year = dateObject.getFullYear()
        const month = dateObject.getMonth() + 1
        const day = dateObject.getDay()
        const hour = dateObject.getHours()
        const minutes = dateObject.getMinutes()
        const seconds = dateObject.getSeconds()
        const formatdate = `${year}/${month}/${day} ${hour}:${minutes}:${seconds}`
        document.querySelector('#boxMessages').innerHTML += 
        `<div class="alert alert-primary" role="alert">
            ${m}
            <div>
                <small class="fst-italic fw-bold">${user}</small>
                <small class="float-end">${formatdate}</small>
            </div>
        </div>
        `
        
    }
})



