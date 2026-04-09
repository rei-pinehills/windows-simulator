const input = document.getElementById("command-input");
const output =document.getElementById("output");

const commands = {
    help: "Available commands: dir, cd, cls, ipconfig, ping, whoami, hostname, date, echo, help",
    dir: "Volume in drive C has no label.\n Directory of C:\\Users\\Rei\\n\n<DIR> Desktop\n<DIR> Documents\n<DIR> Downloads\n<FILE> notes.txt",
    whoami: "rei-pc\\rei",
    hostname: "rei-pc",
    date: new Date().toLocaleDateString(),
    ipconfig: "Windows IP Configuration\n\nEthernet adapter:\n   IPv4 Address: 192.168.1.5\n.  Subnet Mask: 255.255.255.0\n.  Default Gateway: 192.168.1.1",
};
function printLine(text, isError = false){
    text.split("\n").forEach(line => {
        const div = document.createElement("div");
        div.classList.add("output-line");
        if (isError) div.classList.add("error");
        div.textContent = line;
        output.appendChild(div);
    });
}
input.addEventListener("keydown", function(e){
    if (e.key === "Enter"){
        const cmd = input.value.trim().toLowerCase();
        printLine("C:\\Users\\Rei> " + cmd);

        if (cmd === "cls"){
        output.innerHTML = "";
        } else if (cmd ===""){
         // do nothing 
        } else if (cmd.startsWith("echo ")){
        printLine(cmd.slice(5));
        } else if (cmd.startsWith("cd ")){
        printLine("Access denied or path not found.");
        } else if (cmd.startsWith("ping ")){
        const target = cmd.slice(5);
        printLine("Pinging " + target + " with 32 bytes of data:\nReply from " + target + ": bytes=32 time=12ms TTL=56\nReply from " + target + ": bytes=32 time=11ms TTL=56");
        } else if (commands[cmd]){
        printLine(commands[cmd]);
        } else{
        printLine("'" + cmd + "' is not recognized as an internal or external command.", true);
        }
        input.value = "";
        output.scrollTop = output.scrollHeight;
    }
});