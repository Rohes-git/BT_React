import { Provider } from "react-redux";
import ChildrenForRedux from "./ChildrenForRedux";
import store from "./store";

export const Run = () => {
    return (
        //Hello from Roheswaran
        //Hello again from Rohes
        <Provider store={store}>
                <ChildrenForRedux />
        </Provider>
    );
};

export default Run;
