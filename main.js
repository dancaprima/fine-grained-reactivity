let Observer = null;
let triggered = false;

function useState(value) {
    const obs = new Set();
    return [
        () => {
            //enable this if you want to make sure that the value is updated only on one effect
            // if (triggered) {
            //     return value;
            // }
            if (Observer) {
                obs.add(Observer);
                triggered = true;
            }

            return value;
        },
        (v) => {
            value = v;
            console.log({ obs });
            obs.forEach((observer) => observer());
        },
    ];
}

function useEffect(callback) {
    function compute() {
        Observer = compute;
        // change value on text content and also call value getter "value()"
        callback();
        // clear var
        Observer = null;
    }
    return compute();
}

function render() {
    const [value, setValue] = useState(0);
    // setInterval(() => setValue(value() + 1), 1000);
    const container = document.createElement("div");
    const totalComponent = document.createElement("div");
    const button = document.createElement("button");
    button.textContent = "Add 100";
    button.addEventListener("click", () => {
        setValue(value() + 100);
    });
    document.body.appendChild(button);
    document.body.appendChild(totalComponent);

    useEffect(() => {
        container.textContent = value();
    });

    useEffect(() => {
        totalComponent.textContent = value() * 2;
    });

    return container;
}

document.getElementById("app").appendChild(render());
