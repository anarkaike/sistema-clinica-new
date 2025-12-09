<?php

namespace Tests\Feature;

use Tests\TestCase;

class EvolutionValidationTest extends TestCase
{
    public function test_send_buttons_requires_buttons_array()
    {
        $res = $this->postJson('/api/v1/integrations/evolution/messages/buttons', [
            'business_id' => 1,
            'instance' => 'my-instance',
            'number' => '5599',
            'title' => 'T',
            'description' => 'D'
        ]);
        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['buttons']);
    }

    public function test_group_update_participant_requires_action_enum()
    {
        $res = $this->postJson('/api/v1/integrations/evolution/groups/updateParticipant', [
            'business_id' => 1,
            'instance' => 'my-instance',
            'groupJid' => '123@g.us',
            'action' => 'invalid',
            'participants' => ['5599']
        ]);
        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['action']);
    }

    public function test_storage_get_media_url_requires_id()
    {
        $res = $this->postJson('/api/v1/integrations/evolution/storage/s3/getMediaUrl', [
            'business_id' => 1,
            'instance' => 'my-instance'
        ]);
        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['id']);
    }

    public function test_error_payload_has_title_and_detail()
    {
        $res = $this->postJson('/api/v1/integrations/evolution/messages/buttons', [
            'business_id' => 1,
            'instance' => 'my-instance',
            'number' => '5599',
            'title' => 'T',
            'description' => 'D'
        ]);
        $res->assertStatus(422);
        $res->assertJsonStructure([
            'type', 'title', 'status', 'detail', 'errors'
        ]);
    }

    public function test_instance_set_presence_invalid_value()
    {
        $res = $this->postJson('/api/v1/integrations/evolution/instance/setPresence', [
            'business_id' => 1,
            'instance' => 'my-instance',
            'presence' => 'busy'
        ]);
        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['presence']);
    }

    public function test_template_create_invalid_category()
    {
        $res = $this->postJson('/api/v1/integrations/evolution/templates/create', [
            'business_id' => 1,
            'instance' => 'my-instance',
            'name' => 'tmpl1',
            'category' => 'INVALID',
            'language' => 'pt_BR',
            'components' => [['type' => 'BODY', 'text' => 'Olá']]
        ]);
        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['category']);
    }

    public function test_message_send_text_missing_number()
    {
        $res = $this->postJson('/api/v1/integrations/evolution/messages/text', [
            'business_id' => 1,
            'instance' => 'my-instance',
            'text' => 'Olá mundo'
        ]);
        $res->assertStatus(422);
        $res->assertJsonValidationErrors(['number']);
    }
}
