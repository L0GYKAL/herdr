import unittest,runpy,io
from unittest.mock import patch,Mock
d=runpy.run_path("herdr-ready")['wait_for_restore'].__globals__
class Test(unittest.TestCase):
 def test_wait(self):
  with patch.dict(d,running=lambda:False,has_codex=lambda:True,account_ready=Mock(side_effect=[False,TimeoutError(),True])),patch('subprocess.run',side_effect=[Mock(returncode=i) for i in [6,28,0,0,0]]),patch('time.sleep') as delay:
   d['wait_for_restore']()
   self.assertEqual(delay.call_count,4)
   self.assertEqual(d['account_ready'].call_count,3)
 def test_offline(self):
  for active,saved in [(True,True),(False,False)]:
   with patch.dict(d,running=lambda:active,has_codex=lambda:saved,ready=Mock()):
    d['wait_for_restore']()
    d['ready'].assert_not_called()
 def test_rpc(self):
  for payload,expected in [('{"error":{"code":-32603}}',False),('{"result":{"account":null,"requiresOpenaiAuth":true}}',False),('{"result":{"account":{"type":"chatgpt"}}}',True)]:
   p=Mock(stdin=io.StringIO(),stdout=io.StringIO('{"id":1,"result":{"userAgent":"test"}}\n{"id":2,'+payload[1:]+'\n'))
   with patch('subprocess.Popen',return_value=p):
    self.assertEqual(d['account_ready'](),expected)
 def test_cancel(self):
  with patch.dict(d,running=lambda:False,has_codex=lambda:True,ready=Mock(side_effect=KeyboardInterrupt)):
   self.assertRaises(KeyboardInterrupt,d['wait_for_restore'])
