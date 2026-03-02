package com.wavemaker.devicemanagement_prism.getDeviceAggregator.service;


import com.wavemaker.devicemanagement_prism.getDeviceAggregator.model.*;
import com.wavemaker.devicemanagement_prism.getDeviceAggregator.model.RootRequest;
import com.wavemaker.devicemanagement_prism.getDeviceAggregator.model.RootResponse;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.lang.Object;
import org.springframework.util.MultiValueMap;
import feign.*;

public interface GetDeviceAggregatorService {

  /**
   * 
   * 
    * @param body RequestBody (optional)
   * @return RootResponse
   */
  @RequestLine("POST /deviceAggregator/deviceAggregator")
  @Headers({
    "Content-Type: application/json",
    "Accept: application/json",  })
  RootResponse invoke(RootRequest body);

}
