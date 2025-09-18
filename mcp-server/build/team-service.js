import * as fs from 'fs';
export class TeamService {
    team;
    constructor() {
        const team_data = fs.readFileSync('/Users/ednit/code/AI/session/mcp-server/build/team.json', 'utf8');
        this.team = JSON.parse(team_data);
    }
    getAllTeamMembers() {
        return this.team.team_members;
    }
    getTeamMemberByName(name) {
        var team_members = this.team.team_members.filter(item => item.name.toLowerCase().includes(name.toLowerCase()));
        if (team_members.length != 1) {
            throw ("Invalid Input: " + name);
        }
        return team_members[0];
    }
}
