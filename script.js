const messageInput = document.querySelector('.message-input');

const handleOutgooingMessage = (userMessage)=>{
    
}
messageInput.addEventListener('keydown',(e)=>{
    const userMessage = e.target.value.trim();
    if(e.key === 'Enter'&& userMessage)
    {
        handleOutgoingMessage( userMessage);
        
    }
})