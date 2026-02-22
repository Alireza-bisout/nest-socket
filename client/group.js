const group = io("http://localhost:3000/group");
group.on("connect", () => {
    console.log("Connected to group server");
    group.emit("list", { message: "send group list" })

    group.on("list", (data) => {
        console.log("Received group list from server:", data);
    });
});