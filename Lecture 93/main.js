
import {createRequire} from "node:module"

const require = createRequire(import.meta.url) // creating a custom require to use commonJs in ESmodule

const Payment = require("./payment.cjs")

import like from "./chat.js";
import { chat , comment}  from "./chat.js";

comment();
chat();
like();

Payment.payment();
Payment.refund();
