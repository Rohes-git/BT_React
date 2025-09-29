import { Provider } from "react-redux";
import ChildrenForRedux from "./ChildrenForRedux";
import store from "./store";

export const Run = () => {
    return (
        //Hello from Roheswaran
        //Finally
        <Provider store={store}>
                <ChildrenForRedux />
        </Provider>
    );
};

export default Run;
