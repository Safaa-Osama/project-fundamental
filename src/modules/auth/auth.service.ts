import notificationService from "../../Common/services/notification.service"
import redisService from "../../Common/services/redis.service"
import tokenService from "../../Common/services/token.service"




class AuthService {
    private readonly _redisService = redisService
    private readonly _tokenService = tokenService
    private readonly _notificationService = notificationService


    constructor() { }


  
}

export default new AuthService()