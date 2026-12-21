import {login} from '../api/academy-report/access'
export const dynamic='force-dynamic'
export function GET(req:Request){return login(req)}
