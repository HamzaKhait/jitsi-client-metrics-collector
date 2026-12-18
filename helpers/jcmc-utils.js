const net = require('net');

var jcmcUtils = {};

// Private and loopback ranges, for both IP families
const privateIPs = new net.BlockList();
privateIPs.addSubnet('10.0.0.0', 8, 'ipv4');      // 10.0.0.0 - 10.255.255.255
privateIPs.addSubnet('172.16.0.0', 12, 'ipv4');   // 172.16.0.0 - 172.31.255.255
privateIPs.addSubnet('192.168.0.0', 16, 'ipv4');  // 192.168.0.0 - 192.168.255.255
privateIPs.addSubnet('127.0.0.0', 8, 'ipv4');     // loopback
privateIPs.addAddress('::1', 'ipv6');             // loopback
privateIPs.addSubnet('fc00::', 7, 'ipv6');        // unique local addresses

jcmcUtils.isPrivateIP = function(ip) {
    if (typeof ip !== 'string') {
      return false;
    }

    // An IPv4 client reaching a dual-stack socket is seen as ::ffff:a.b.c.d
    const address = ip.replace(/^::ffff:(?=\d+\.\d+\.\d+\.\d+$)/i, '');

    if (net.isIPv4(address)) {
      return privateIPs.check(address, 'ipv4');
    }
    if (net.isIPv6(address)) {
      return privateIPs.check(address, 'ipv6');
    }
    return false;
  }

module.exports = jcmcUtils;
